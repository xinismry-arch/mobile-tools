const main = document.querySelector("main");
const heading = document.querySelector("h1");
const detail = document.querySelector("p");
const duration = document.querySelector("#duration");
const button = document.querySelector("button");

async function checkConnection() {
  main.dataset.state = "loading";
  heading.textContent = "页面已打开";
  detail.textContent = "正在检查网站连接…";
  duration.textContent = "—";
  button.disabled = true;
  button.textContent = "正在测试…";

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  const start = performance.now();
  try {
    const response = await fetch("./ping.txt", {
      signal: controller.signal, cache: "no-store", credentials: "omit"
    });
    if (!response.ok || (await response.text()).trim() !== "mobile-tools-ok") {
      throw new Error("Unexpected response");
    }
    duration.textContent = Math.round(performance.now() - start) + " 毫秒";
    main.dataset.state = "ok";
    heading.textContent = "连接正常";
    detail.textContent = "当前网络可以访问这个网站。";
  } catch {
    main.dataset.state = "error";
    heading.textContent = "连接未成功";
    detail.textContent = "未收到网站的有效响应，请稍后重试。";
  } finally {
    clearTimeout(timeout);
    button.disabled = false;
    button.textContent = "重新测试";
  }
}

button.addEventListener("click", checkConnection);
checkConnection();
