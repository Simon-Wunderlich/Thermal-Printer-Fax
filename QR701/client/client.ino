#include <Adafruit_Thermal.h>
#include <string.h>
#include "stdlib.h"
#include "SafeStringReader.h"
#include <HTTPClient.h>
#include <ArduinoJson.h>
#include <WiFiManager.h>

const String USER = "hi";


void setup() {
  Serial.begin(9600);
  delay(2000);
  while (!Serial) {
    ;
  }

  WiFiManager wm;
  bool connected = wm.autoConnect("ESP32-Setup", "printer password");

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
  printer.println(F(msg["header"]));
  printer.setSize('M');
  printer.println(F(msg["body"]));
  
  if (msg["img"]["has_data"]) {
    printer.printBitmap(
      msg["img"]["width"], 
      msg["img"]["height"], 
      msg["img"]["data"]
    );
  }
  printer.feed(2);  
}

void printerSleep(void) {
    printer.sleep();
    delay(3000L);
}

void printerWakeUp(void) {
    printer.wake();
    printer.setDefault();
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

  printerWakeUp();
  
  for(int i = 0; i < length; i++) {
    print(doc["messages"][i].to<JsonObject>());
  }

  printerSleep();
}

void loop() {
  poll();
  delay(5000);
}
