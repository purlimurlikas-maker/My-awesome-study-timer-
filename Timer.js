export default class Timer {
    constructor(root){
      root.innerHTML =  Timer.getHTML ();

        this.el = {
        hours: root.querySelector(".timer__part--hours"),
        minutes: root.querySelector(".timer__part--minutes"),
        seconds: root.querySelector(".timer__part--seconds"),
        inputHours: root.querySelector(".timer__input--hours"),
        inputMinutes: root.querySelector(".timer__input--minutes"),
        inputSeconds: root.querySelector(".timer__input--seconds"),
        control: root.querySelector(".timer__btn--control"),
        reset: root.querySelector(".timer__btn--reset"),
        inputPanel: root.querySelector(".timer__inputs"),
        editButton: root.querySelector(".timer__btn--edit"),
        };

        this.interval = null;
        this.remainingSeconds = 0;
        
        this.updateInterfaceTime()
        this.updateInterfaceControls()

        this.el.editButton.addEventListener("click", () => {
            this.el.inputPanel.hidden = false;
            this.el.editButton.hidden = true;
            this.el.inputHours.focus();
});

        this.el.control.addEventListener("click", () => {
            if (this.interval === null) {
                this.start ();
            }
            else {
                this.stop ();
            }
        });

        this.el.reset.addEventListener("click", () => {
            const hours = Number(this.el.inputHours.value);
            const minutes = Number(this.el.inputMinutes.value);
            const seconds = Number(this.el.inputSeconds.value);

            if (
                ![hours, minutes, seconds].every(Number.isInteger) ||
                hours < 0 || hours > 999 ||
                minutes < 0 || minutes > 59 ||
                seconds < 0 || seconds > 59 ||
                hours + minutes + seconds === 0
            ) {
                alert("Enter a duration greater than zero. Minutes and seconds must be 0–59.");
                return;
            }

            this.stop();
            this.remainingSeconds = hours * 3600 + minutes * 60 + seconds;
            this.updateInterfaceTime();
        });
    }

    updateInterfaceTime() {
        const hours = Math.floor(this.remainingSeconds / 3600);
        const minutes = Math.floor((this.remainingSeconds % 3600) / 60);
        const seconds = this.remainingSeconds % 60;
        
        this.el.hours.textContent = hours.toString().padStart(2, "0");
        this.el.minutes.textContent = minutes.toString().padStart(2, "0");
        this.el.seconds.textContent = seconds.toString().padStart(2, "0");

        this.el.inputPanel.hidden = true;       
        this.el.editButton.hidden = false;
        this.el.editButton.textContent = "Change time";
    
    }

    updateInterfaceControls() {
        if (this.interval === null) {
            this.el.control.innerHTML = `<span class="material-icons">play_arrow</span>`;
            this.el.control.classList.add("timer__btn--start");
            this.el.control.classList.remove("timer__btn--stop");
        } else {
            this.el.control.innerHTML = `<span class="material-icons">pause</span>`;
            this.el.control.classList.add("timer__btn--stop");
            this.el.control.classList.remove("timer__btn--start");
        }
    }

    start() {
        if (this.remainingSeconds === 0) return;

        this.interval = setInterval(()=> {
            this.remainingSeconds--;
            this.updateInterfaceTime();

            if(this.remainingSeconds === 0) {
                this.stop();
            }
        }, 1000);

        this.updateInterfaceControls();
    }

    stop(){
        clearInterval(this.interval);

        this.interval = null;

        this.updateInterfaceControls();
    }

    static getHTML () {
        return `
        <span class="timer_part timer__part--hours">00</span>
          <span class="timer_part">:</span>
          <span class="timer_part timer__part--minutes">00</span>
          <span class="timer_part">:</span>
          <span class="timer_part timer__part--seconds">00</span>
          <button type="button" class="timer__btn timer__btn--control timer__btn--start">
            <span class="material-icons"><span class="material-symbols-outlined">play_arrow</span>
          </button>
          <div class="timer__inputs" hidden>
          <button type="button" class="timer__btn timer__btn--reset">
            <span class="material-icons"><span class="material-symbols-outlined">timer</span>
          </button>
            <label>Hours <input type="number" class="timer__input--hours" min="0" max="999" step="1" value="0"></label>
            <label>Minutes <input type="number" class="timer__input--minutes" min="0" max="59" step="1" value="0"></label>
            <label>Seconds <input type="number" class="timer__input--seconds" min="0" max="59" step="1" value="0"></label>
            </div>
            <button type="button" class="timer__btn--edit">Set time</button>
        `;
    }
}