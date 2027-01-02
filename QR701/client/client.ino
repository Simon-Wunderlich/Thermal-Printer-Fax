#include <Adafruit_Thermal.h>
#include <string.h>
#include "stdlib.h"
#include "SafeStringReader.h"
#include <HTTPClient.h>
#include <ArduinoJson.h>
#include <WiFiManager.h>
#include "mbedtls/base64.h"
#include <SoftwareSerial.h>

const String USER = "Simon";

const int BAUDRATE = 9600;
const byte RX_PIN = 20; // goes to TX on printer
const byte TX_PIN = 21; // goes to RX on 
EspSoftwareSerial::UART printerSerial;
Adafruit_Thermal printer(&printerSerial);

void setup() {
  Serial.begin(BAUDRATE);

  printerSerial.begin(BAUDRATE, SWSERIAL_8N1, RX_PIN, TX_PIN, false);
  printer.begin();
  
  WiFiManager wm;
  bool connected = wm.autoConnect("Fax-Setup", "printer password");

  if (!connected) {
    Serial.println("Failed to connect. Restarting...");
    delay(3000);
    ESP.restart();
  }

  Serial.print("Connected! IP: ");
  Serial.println(WiFi.localIP());
}

void print(JsonObject msg) {
  printer.justify('L');
  printer.setSize('S');
  printer.println(F(msg["header"].as<const char*>()));
  printer.setSize('M');
  printer.println(F(msg["body"].as<const char*>()));
  
  if (msg["img"]["has_data"]) {
    const char* data = msg["img"]["data"];
    size_t len = strlen(data);
    uint8_t bitmap_buffer[len]; 
    size_t output_len = 0;
    
    int ret = mbedtls_base64_decode(
      bitmap_buffer,
      sizeof(bitmap_buffer),
      &output_len,
      (const unsigned char*)data,
      len
    );

    if (ret == 0)
    {
      printer.printBitmap(
        msg["img"]["width"].as<int>(), 
        msg["img"]["height"].as<int>(), 
        bitmap_buffer,
        false
      );
    }
    else {
      printer.setSize('S');
      printer.println(F("IMAGE FAILED TO LOAD"));
    }

  }
  printer.feed(2);  
}

void poll() {
  HTTPClient http;

  String url = "http://fax.sorry.horse/server/poll/" + USER;
  
  http.begin(url);
  int httpResponseCode = http.GET();
  if (httpResponseCode <= 0) {
    return;
  }
  StaticJsonDocument<200> doc;
  DeserializationError error = deserializeJson(doc, http.getString());

  if (error) {
    return;
  }

  int length = doc["count"];

  if (length == 0) {
    return;
  }
  for(int i = 0; i < length; i++) {
    print(doc["messages"][i].to<JsonObject>());
  }
}

void loop() {
  if (printer.hasPaper()) {
    poll();
  }
  delay(5000);
}
