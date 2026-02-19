function injectTimer() {
    const style = document.createElement("style");
    style.innerText = `
    #global-timer-container {
      position: fixed;
      z-index: 9999999;
      top: 60px;
      right: 60px;
      display: flex;
      box-shadow: 0px 4px 11px 1px;
      gap: 8px;
      background-color: #383838;
      padding: 4px;
      border-radius: 8px;
    }
    .timer-btn {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      line-height: 1.2;
      justify-content: center;
      background: #00000095;
      color: white;
      border-radius: 6px;
      border: 1px solid #000000dd;
    }
    .timer-value {
      font-size: 24px;
      line-height: 1.4;
      color: #1133ff;
    }
    `
    document.head.appendChild(style);
    const container = document.createElement("div");
    container.id = "global-timer-container";
    const child = `
    <button id="timer-playPause" class="timer-btn">&#x25B6;</button>
    <span id="timer-display" class="timer-value">00:00:00</span>
    <button id="timer-reset" class="timer-btn">&#x27F3;</button>
    `
    container.innerHTML = child;
    document.body.appendChild(container);
    const script = document.createElement("script");
    script.id = "global-timer-executor";
    script.type = "text/javascript";
    const scriptValue = `
    function createStopwatch({ onTick } = {}) {
      let startTime = 0;
      let elapsed = 0;
      let intervalId = null;
    
      function start() {
        if (intervalId) return; // prevent double start
        startTime = Date.now() - elapsed;
        intervalId = setInterval(() => {
          elapsed = Date.now() - startTime;
          if (onTick) onTick(getTime());
        }, 1000);
      }
    
      function pause() {
        clearInterval(intervalId);
        intervalId = null;
      }
    
      function reset() {
        pause();
        elapsed = 0;
        if (onTick) onTick(getTime());
      }
    
      function getTime() {
        const totalSeconds = Math.floor(elapsed / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
    
        return { hours, minutes, seconds };
      }
    
      return { start, pause, reset, getTime };
    }

    const target = document.getElementById("timer-display")

    const stopwatch = createStopwatch({
      onTick: ({hours, minutes, seconds}) => {
        target.innerHTML = String(hours).padStart(2, "0") + ":"
                          + String(minutes).padStart(2, "0") + ":"
                          + String(seconds).padStart(2, "0");
      }
    });

    document.getElementById("timer-playPause").addEventListener("click", (e) => {
      if(e.target.innerHTML ==  "▶") {
        stopwatch.start();
        e.target.innerHTML = "&#x23F8;";
      } else {
      stopwatch.pause();
      e.target.innerHTML = "&#x25B6;";
      }
    })
    document.getElementById("timer-reset").addEventListener("click", (e) => {
      stopwatch.reset();
      document.getElementById("timer-playPause").innerHTML = "&#x25B6;";
    })
    `
  script.textContent = scriptValue;
  document.head.appendChild(script);
}


