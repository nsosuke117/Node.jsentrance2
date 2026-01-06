const e = require("express");
const express = require("express");
const app = express();
let msgmain = "";

app.use(express.json()); // JSON形式のボディを解析
app.use(express.urlencoded({ extended: true })); // フォームデータ形式のボディを解析

/* const { MongoClient, ServerApiVersion } = require("mongodb");
const uri =
  "mongodb+srv://Sosuke:e7rkheuyuhmax@sosuke117.x9vpax7.mongodb.net/?appName=sosuke117";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } catch {
    console.log(e);
  }
}

run().catch(console.dir); */

const listener = app.listen(3000, function () {
  console.log(listener.address().port);
});

//ミドルウェア設定:publicフォルダの内容をWebページに表示
app.use(express.static("public"));

app.get("/", function (req, res) {});

app.post("/", function (req, res) {
  console.log(req.body, "this is server console.");

  if (req.body.type === "sendmsg") {
    msgmain += "¥s" + req.body.user + ":" + req.body.text + "¥e";

    console.log(msgmain);

    /*res.send({
      message: msgmain,
    });*/
  } else if (req.body.type === "checkmsg") {
    res.send({
      message: msgmain,
    });
  } else {
    console.log("hahaha");
  }
});
