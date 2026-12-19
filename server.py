import json

from flask import Flask, Response, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)


# need to figure out how to parse through user_id from js
@app.route("/get")
def get_msgs(user_id):
    # load msg backlog
    with open("msgbank/" + user_id + ".json", "r") as f:
        msgs = json.load(f)
    # set msg backlog to default state
    with open("msgbank/" + user_id + ".json", "w") as f:
        json.dump("[]", f)
    # return msg backlog
    response = jsonify(msgs)
    response.headers.add("Access-Control-Allow-Origin", "*")
    return response


def processImg(img_data):
    return img_data


@app.route("/set", methods=["POST"])
def send_msg(user_id, sender, message, img_data=None):
    # load msg backlog
    with open("msgbank/" + user_id + ".json", "r") as f:
        msgs = json.load(f)
    # check if an image has been sent
    if img_data is not None:
        img_data = processImg(img_data)
    msgs.append(
        {"user_id": user_id, "sender": sender, "message": message, "img_data": img_data}
    )
    with open("msgbank/" + user_id + ".json", "w") as f:
        json.dump(msgs, f, indent=4)
    # bing bong- change
    response = jsonify(msgs)
    response.headers.add("Access-Control-Allow-Origin", "*")
    return response


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=6105, debug=True)
