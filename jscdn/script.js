const quizData = [
    {
        index : 0,
        content : `<div>
                <quiz-question class="quiz-question-main">
                    <h2 class="question-an text-center">What's your name</h2>
                </quiz-question>
                <quiz-input class="quiz-input-block">
                    <div class="quiz-input--main flex align-centerr justify-center">
                        <input type="text" placeholder="Write your Name" name="quiz-name" class="quiz_data_input" id="quiz--name-an" />
                    </div>
                </quiz-input>
            </div>`
    },
    {
        index : 1,
        content : `<div>
                <quiz-question class="quiz-question-main">
                    <h2 class="question-an text-center">What's your Email</h2>
                </quiz-question>
                <quiz-input class="quiz-input-block">
                    <div class="quiz-input--main flex align-centerr justify-center">
                        <input type="email" placeholder="Write your email" name="quiz-name" class="quiz_data_input" id="quiz--name-an" />
                    </div>
                </quiz-input>
            </div>`
    },
    {
        index : 2,
        content : `<div>
                <quiz-question class="quiz-question-main">
                    <h2 class="question-an text-center">What is your age?</h2>
                </quiz-question>
                <quiz-input class="quiz-input-block">
                    <div class="quiz-input--main flex align-centerr justify-center">
                        <form>
                            <label>
                              <input type="radio" name="age" class="quiz_data_input age-field" value="18-24">
                              18–24 years
                            </label><br>
                            <label>
                              <input type="radio" name="age" class="quiz_data_input age-field" value="25-34">
                              25–34 years
                            </label><br>
                            <label>
                              <input type="radio" name="age" class="quiz_data_input age-field" value="35-44">
                              35–44 years
                            </label><br>
                            <label>
                              <input type="radio" name="age" class="quiz_data_input age-field" value="45-54">
                              45–54 years
                            </label><br>
                            <label>
                              <input type="radio" name="age" class="quiz_data_input age-field" value="55+">
                              55+ years
                            </label>
                        </form>
                    </div>
                </quiz-input>
            </div>`
    },
    {
        index : 3,
        content : `<div>
                <quiz-question class="quiz-question-main">
                    <h2 class="question-an text-center"> What is your height?</h2>
                </quiz-question>
                <quiz-input class="quiz-input-block">
                    <div class="quiz-input--main flex align-centerr justify-center">
                        <input type="number" placeholder="your Height in cm" name="quiz-height" min="130" class="quiz_data_input" id="quiz--height-an" />
                    </div>
                </quiz-input>
            </div>`
    },
    {
        index : 4,
        content : `<div>
                <quiz-question class="quiz-question-main">
                    <h2 class="question-an text-center">What is your current weight?</h2>
                </quiz-question>
                <quiz-input class="quiz-input-block">
                    <div class="quiz-input--main flex align-centerr justify-center">
                        <input type="number" placeholder="your weight in kg" name="quiz-weight" min="30" class="quiz_data_input" id="quiz--weight-an" />
                    </div>
                </quiz-input>
            </div>`
    },
    {
        index: 5,
        content: `<div>
                <quiz-question class="quiz-question-main">
                    <h2 class="question-an text-center">Do you have any diagnosed medical conditions?</h2>
                </quiz-question>
                <quiz-input class="quiz-input-block">
                    <div class="quiz-input--main flex align-centerr justify-center">
                        <div class="w-[70%] checkbox-flex flex justify-between">
                          <div class="checkbox-right">
                            <input type="checkbox" name="quiz-medical-condition" class="quiz_data_input multiselect-field" id="quiz--medicalCondition-an" value="Diabetes" /> <label>Diabetes</label><br>
                            <input type="checkbox" name="quiz-medical-condition" class="quiz_data_input multiselect-field" id="quiz--medicalCondition-an" value="Thyroid disorder (Hypo/Hyper)"/> <label>Thyroid disorder (Hypo/Hyper)</label><br>
                            <input type="checkbox" name="quiz-medical-condition" class="quiz_data_input multiselect-field" id="quiz--medicalCondition-an" value="PCOS / PCOD"/> <label>PCOS / PCOD</label><br>
                            <input type="checkbox" name="quiz-medical-condition" class="quiz_data_input multiselect-field" id="quiz--medicalCondition-an" value="Hypertension (High BP)"/> <label>Hypertension (High BP)</label>
                          </div>
                          <div class="checkbox-left">
                            <input type="checkbox" name="quiz-medical-condition" class="quiz_data_input multiselect-field" id="quiz--medicalCondition-an" value="High cholesterol"/> <label>High cholesterol</label><br>
                            <input type="checkbox" name="quiz-medical-condition" class="quiz_data_input multiselect-field" id="quiz--medicalCondition-an" value="Other hormonal or reproductive health conditions"/> <label>Other hormonal or reproductive health conditions</label><br>
                            <input type="checkbox" name="quiz-medical-condition" class="quiz_data_input multiselect-field" id="quiz--medicalCondition-an" value="None"/> <label>None</label><br>
                            <input type="checkbox" name="quiz-medical-condition" class="quiz_data_input multiselect-field" id="quiz--medicalCondition-an" data-attribute-box="other-additional-input-box" /> <label>Other (please specify)</label>
                          </div>
                        </div>
                    </div>
                </quiz-input>
            </div>`
    },
    {
        id: 6,
        content: `<div>
                <quiz-question class="quiz-question-main">
                    <h2 class="question-an text-center">On average, how physically active are you on a typical day?</h2>
                  <p class="w-full text-center">(Include your work, commute, chores, and exercise)</p>
                </quiz-question>
                <quiz-input class="quiz-input-block">
                    <div class="quiz-input--main flex align-center justify-center">
                        <form class="flex justify-between ">
                            <div class="right-block">
                              <label>
                                <input type="radio" name="age" class="quiz_data_input" value="mostly-sitting">
                                Mostly sitting - <span class="small-font">(&#60;2,000 steps/day or &#60;15 min of light activity (pranayam, walking))</span>
                              </label><br>
                              <label>
                                <input type="radio" name="age" class="quiz_data_input" value="light-movement">
                                Light movement - <span class="small-font">(2,000–5,000 steps/day or 15–30 min of light activity (yoga, pilates))</span>
                              </label><br>
                              <label>
                                <input type="radio" name="age" class="quiz_data_input" value="moderate-movement">
                                Moderate movement - <span class="small-font">(5,000–8,000 steps/day or 30–60 min of activity (walking, household chores, standing work, gym exercises))</span>
                              </label><br>
                              <label>
                                <input type="radio" name="age" class="quiz_data_input" value="high-movement">
                                High movement - <span class="small-font">(&#62;8,000 steps/day or &#62;60 min of activity (on feet most of the day, active job, regular workouts including weight lifting))</span>
                              </label>
                            </div>
                        </form>
                    </div>
                </quiz-input>
            </div>`
    },
    {
        id: 7,
        content: `<div>
                <quiz-question class="quiz-question-main">
                    <h2 class="question-an text-center">How often do you consume high-sugar/high-carb foods?</h2>
                </quiz-question>
                <quiz-input class="quiz-input-block">
                    <div class="quiz-input--main flex align-centerr justify-center">
                        <form class="flex justify-center w-[70%] gap-[20px]">
                            <div class="right-block">
                              <label>
                                <input type="radio" name="sugarConsumption" class="quiz_data_input" value="rarely">
                                Rarely
                              </label><br>
                              <label>
                                <input type="radio" name="sugarConsumption" class="quiz_data_input" value="sometimes">
                                Sometimes
                              </label><br>
                            </div>
                            <div class="left-block">
                              <label>
                                <input type="radio" name="sugarConsumption" class="quiz_data_input" value="often">
                                Often
                              </label><br>
                              <label>
                                <input type="radio" name="sugarConsumption" class="quiz_data_input" value="daily">
                                Daily
                              </label><br>
                          </div>
                        </form>
                    </div>
                </quiz-input>
            </div>`
    },
    {
        id: 8,
        content: `<div>
                <quiz-question class="quiz-question-main">
                    <h2 class="question-an text-center">How many hours do you sleep per night?</h2>
                </quiz-question>
                <quiz-input class="quiz-input-block">
                    <div class="quiz-input--main flex align-centerr justify-center">
                        <form class="flex justify-between">
                            <div class="right-block">
                              <label>
                                <input type="radio" name="sugarConsumption" class="quiz_data_input" value="less-than-6-hrs">
                                Less than 6 hrs
                              </label><br>
                              <label>
                                <input type="radio" name="sugarConsumption" class="quiz_data_input" value="6–8-hrs">
                                6–8 hrs
                              </label><br>
                              <input type="radio" name="sugarConsumption" class="quiz_data_input" value="more-than-8-hrs">
                                More than 8 hrs
                              </label>
                            </div>
                        </form>
                    </div>
                </quiz-input>
            </div>`
    },
    {
        id: 9,
        content: `<div>
                <quiz-question class="quiz-question-main">
                    <h2 class="question-an text-center">How many glasses of water do you take per day? </h2>
                </quiz-question>
                <quiz-input class="quiz-input-block">
                    <div class="quiz-input--main flex align-centerr justify-center">
                        <form class="flex justify-between">
                            <div class="right-block">
                              <label>
                                <input type="radio" name="sugarConsumption" class="quiz_data_input" value="<-1-L--(-less-than-4-glasses-)">
                                <1 L (less than ~4 glasses)
                              </label><br>
                              <label>
                                <input type="radio" name="sugarConsumption" class="quiz_data_input" value="1–2-L-(-about-4–8-glasses-)">
                                1–2 L (about 4–8 glasses)
                              </label><br>
                              <input type="radio" name="sugarConsumption" class="quiz_data_input" value=">-2-L-(-more-than-8-glasses-)">
                                >2 L (more than ~8 glasses)
                              </label>
                            </div>
                        </form>
                    </div>
                </quiz-input>
            </div>`
    },
    {
        id: 10,
        content: `<div class="text-center">
                    <p class="text-center">Hurrahhh! you completed the quiz and now it's time to get your prescription according to your BMI and issues.</p>
                    <button class="text-center cursor-pointer" id="checkYourPrescription--js-initializer" onclick="__quizConclusionPopup()">Check Your Prescription</button>
                </div>`
    }
    
];

let dataIndex = 0;
const back_button = document.getElementById('quiz-button-back');
const next_button = document.getElementById('quiz-button-next');
const questionBox = document.querySelector('.quiz-question-js-rendered')

const data_array = []
const OBJECTdata_array = []
const BMIarray = [];
let BMIdata;


function content_updater() {

    data_array.push(document.querySelector('.quiz_data_input').value)
    console.log(data_array)
    const [name, email, age, height, weight, problem, suffering, dance, color, skinTone] = data_array;
    const customer = {
        name: name,
        email: email,
        age: age,
        height: height,
        weight: weight,
        problem: problem,
        suffering: suffering,
        dance: dance,
        color: color,
        skinTone: skinTone,
        calcBMI: function(){
            const user_bmi = this.weight/((this.height/100) * (this.height/100))
            console.log(user_bmi.toFixed(1))
            if(user_bmi <= 22.9){
                BMIdata = {
                    bmi: user_bmi.toFixed(1),
                    bmiMessage: 'Normal BMI'
                }
                BMIarray.push(BMIdata);
                console.log('Normal BMI')
            } else if(user_bmi > 23 && user_bmi < 24.9){
                BMIdata = {
                    bmi: user_bmi.toFixed(1),
                    bmiMessage: 'Overweight'
                }
                BMIarray.push(BMIdata);
                console.log('Overweight')
            } else if(user_bmi > 25 && user_bmi < 27.4){
                BMIdata = {
                    bmi: user_bmi.toFixed(1),
                    bmiMessage: 'Obese - Class 1 (Lower)'
                }
                BMIarray.push(BMIdata);
                console.log('Obese - Class 1 (Lower)')
            } else if(user_bmi > 27.5 && user_bmi < 29.9){
                BMIdata = {
                    bmi: user_bmi.toFixed(1),
                    bmiMessage: 'Obese - Class 1 (higher)'
                }
                BMIarray.push(BMIdata);
                console.log('Obese - Class 1 (higher)')
            } else if(user_bmi > 30 && user_bmi < 32.4){
                BMIdata = {
                    bmi: user_bmi.toFixed(1),
                    bmiMessage: 'Obese - Class 2'
                }
                BMIarray.push(BMIdata);
                console.log('Obese - Class 2')
            } else if(user_bmi > 32.5 && user_bmi < 34.9){
                BMIdata = {
                    bmi: user_bmi.toFixed(1),
                    bmiMessage: 'Obese - Class 2+'
                }
                BMIarray.push(BMIdata);
                console.log('Obese - Class 2+')
            } else {
                BMIdata = {
                    bmi: user_bmi.toFixed(1),
                    bmiMessage: 'Out of Selection'
                }
                BMIarray.push(BMIdata);
                console.log('Out of Selection')
            }
        }
    }
 
    if(name && email && age && height && weight && problem && suffering && dance && color && skinTone){
        OBJECTdata_array.push(customer)
        console.log('setted')
        console.log(OBJECTdata_array)
    }

    dataIndex++;
    questionBox.innerHTML = quizData[dataIndex].content;
    console.log('updated')
    if(dataIndex == 10){
        console.log('final step')
    }
    switch(dataIndex){
        case 0: document.querySelector('.progress-inner-counter').style.width = "0%";
        break;
        case 1: document.querySelector('.progress-inner-counter').style.width = "10%";
        break;
        case 2: document.querySelector('.progress-inner-counter').style.width = "20%";
        break;
        case 3: document.querySelector('.progress-inner-counter').style.width = "30%";
        break;
        case 4: document.querySelector('.progress-inner-counter').style.width = "40%";
        break;
        case 5: document.querySelector('.progress-inner-counter').style.width = "50%";
        break;
        case 6: document.querySelector('.progress-inner-counter').style.width = "60%";
        break;
        case 7: document.querySelector('.progress-inner-counter').style.width = "70%";
        break;
        case 8: document.querySelector('.progress-inner-counter').style.width = "80%";
        break;
        case 9: document.querySelector('.progress-inner-counter').style.width = "90%";
        break;
        case 10: document.querySelector('.progress-inner-counter').style.width = "100%";
        break;
    }
}

function backContent_updater() {
    dataIndex--;
    questionBox.innerHTML = quizData[dataIndex].content;
    console.log('updated')
    data_array.pop();
    console.log(data_array)
    switch(dataIndex){
        case 0: document.querySelector('.progress-inner-counter').style.width = "0%";
        break;
        case 1: document.querySelector('.progress-inner-counter').style.width = "10%";
        break;
        case 2: document.querySelector('.progress-inner-counter').style.width = "20%";
        break;
        case 3: document.querySelector('.progress-inner-counter').style.width = "30%";
        break;
        case 4: document.querySelector('.progress-inner-counter').style.width = "40%";
        break;
        case 5: document.querySelector('.progress-inner-counter').style.width = "50%";
        break;
        case 6: document.querySelector('.progress-inner-counter').style.width = "60%";
        break;
        case 7: document.querySelector('.progress-inner-counter').style.width = "70%";
        break;
        case 8: document.querySelector('.progress-inner-counter').style.width = "80%";
        break;
        case 9: document.querySelector('.progress-inner-counter').style.width = "90%";
        break;
    }
}

function send_api_data(){
    fetch("192.168.1.55:8000/api/users", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-icequiz-api-key" : "kNRT04Hlz35DxgqxQncsE4pzaCGAfM2y" // MUST include
  },
  body: JSON.stringify(OBJECTdata_array[0]),
})
.then(res => res.json())
.then(data => console.log("Response:", data))
.catch(err => console.error("Error:", err));
}

const namefield = document.querySelector('.name-field');
namefield.addEventListener('input', (e)=>{
    document.querySelector('.customer--name-js').innerText = namefield.value;
})

function __quizConclusionPopup(){
    const conclusionPopup = document.createElement('div');
        conclusionPopup.setAttribute('class', 'conclusion-final-popup--main');
            conclusionPopup.setAttribute('id', 'ip-and--quiz__builds');
                conclusionPopup.innerHTML = `<div class="sub-popup--inner"><div class="top-close--button_div"><div id="close_btn"><i class="fa-solid fa-xmark"></i></div></div><div class="data-content">Hello ${OBJECTdata_array[0].name}, your BMI is 23 and according to our observation based on your responses and inputs you're <b>Overweight</b> </div></div>`
                document.body.insertAdjacentElement('beforebegin', conclusionPopup);
            document.body.style.filter = "brightness(0.5) blur(3px)";
        document.body.style.pointerEvents = "none"
    document.body.style.background = "grey"
    document.querySelector('#close_btn').addEventListener('click', ()=>{
        conclusionPopup.remove();
            document.body.style.filter = "unset";
            document.body.style.pointerEvents = "unset"
        document.body.style.background = "unset"
    })
}