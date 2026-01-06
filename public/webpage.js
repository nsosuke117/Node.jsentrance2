const btn = document.querySelector(".testbtn");
let username;

btn.addEventListener("click", () => {
  username = window.prompt();
});

async function checkmsg() {
  const senddata = {
    type: "checkmsg",
  };

  const response = await fetch("/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(senddata),
  });

  const result = await response.json(); // 応答をJSONとして解析

  let msg1 = result.message;
  msg1 = msg1
    .replaceAll("¥s", "<p>")
    .replaceAll("¥e", '</p><span class="br"></span>');

  document.querySelector("#msgbox").innerHTML = msg1;
}

document
  .querySelector("#form1")
  .addEventListener("submit", async function (event) {
    event.preventDefault();

    const textcontent1 = document.querySelector("#textcontent1").value;

    const senddata = {
      type: "sendmsg",
      user: username,
      text: textcontent1,
    };

    try {
      const response = await fetch("/", {
        // サーバーの '/' (app.post('/') に対応)
        method: "POST",
        headers: {
          // これが重要！「これから送るデータはJSON形式です」とサーバーに伝えます
          "Content-Type": "application/json",
        },
        // JavaScriptオブジェクトを JSON という文字列形式に変換して送ります
        body: JSON.stringify(senddata),
      });

      // 5. サーバーからの応答 (res.send) を受け取ります
      const result = await response.json(); // 応答をJSONとして解析

      let msg1 = result.message;
      msg1 = msg1
        .replaceAll("¥s", "<p>")
        .replaceAll("¥e", '</p><span class="br"></span>');

      /*const msg1 = JSON.stringify(result, null, 2);*/

      document.querySelector("#msgbox").innerHTML = msg1;
      //document.querySelector("#msgbox").textContent = msg1;
    } catch (error) {
      // エラーが発生した場合
      console.error("送信エラー:", error);
      alert("エラーが発生しました: " + error.message);
    }
  });

//3秒ごとに更新をチェック
//setInterval(checkmsg, 3000);
