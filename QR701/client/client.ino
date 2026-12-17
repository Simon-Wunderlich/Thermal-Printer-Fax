#include <Adafruit_Thermal.h>
#include <string.h>
#include "stdlib.h"
#include "SafeStringReader.h"
#include <HTTPClient.h>
#include <ArduinoJson.h>
#include <WiFiManager.h>

const std::string KEY = "hi";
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
  // TODO
  // Implement function
  // Update parameter type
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

  for(int i = 0; i < length; i++) {
    print(doc["messages"][i].to<JsonObject>());
  }
}

void loop() {
  poll();
  delay(5000);
}
