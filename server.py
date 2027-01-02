import json
import base64
import datetime
from io import BytesIO
from PIL import Image
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

empty_bank = {"count" : 0, "messages" : []}

# need to figure out how to parse through user_id from js
@app.route("/server/poll/<user_id>")
def get_msgs(user_id):
    try:
        print(user_id)
        # load msg backlog
        with open("msgbank/" + user_id + ".json", "r") as f:
            msgs = json.load(f)
        # set msg backlog to default state
        with open("msgbank/" + user_id + ".json", "w") as f:
            json.dump(empty_bank, f, indent=4)
        # return msg backlog
        response = jsonify(msgs)
        return response
    except Exception as e:
        print(e)
        return jsonify(empty_bank)


def processImg(img_data):
    _, encoded = img_data.split(",", 1)
    image_bytes = base64.b64decode(encoded)

    img = Image.open(BytesIO(image_bytes)).convert("L")

    bmp_buffer = BytesIO()
    img.save(bmp_buffer, format="BMP")

    bmp_bytes = bmp_buffer.getvalue()

    width, height = img.size
    return { "has_data": True, "width": width, "height": height, "data": encoded }

def generateHeader(sender):
    time = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    return sender + " at " + time

@app.route("/server/set", methods=["POST"])
def send_msg():
    data = request.get_json();
    user_id = data["user_id"]
    message = data["message"]
    header = generateHeader(data["sender"])
    try:
        # load msg backlog
        with open("msgbank/" + user_id + ".json", "r") as f:
            msgs = json.load(f)
    except:
        msgs = empty_bank
    # check if an image has been sent
    img = { "has_data" : False }
    if "img_data" in data:
        img = processImg(data["img_data"])
    msgs["messages"].append(
        {"user_id": user_id, "header": header, "body": message, "img": img}
    )
    msgs["count"] += 1
    with open("msgbank/" + user_id + ".json", "w") as f:
        json.dump(msgs, f, indent=4)

    return "Success", 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=6105, debug=True)
