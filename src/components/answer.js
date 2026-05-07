import {UrlMananger} from "../../utils/UrlMananger.js";
import {Auth} from "../../services/auth.js";
import {CustomHttp} from "../../services/custom-http.js";
import config from "../../config/config.js";

export class Answer {

    constructor() {
        this.userAnswers = null;
        this.quiz = null;
        this.rightAnswers = null;
        this.testNameElement = null;
        this.userDataElement = null;
        this.questionsElement = null;
        this.routeParams = UrlMananger.getQueryParams();
        this.userInfo = Auth.getUserInfo();


        this.init();
        document.getElementById('result').setAttribute('href', '/#/result?id=' + this.routeParams.id);

    }

    async init() {
        try {
            const result = await CustomHttp.request(config.host + '/tests/' + this.routeParams.id + '/result/details?userId=' + this.userInfo.userId)

            if (result) {
                if (result.error) {
                    throw new Error(result.error);
                }
                this.quiz = result;

            }
        } catch (error) {
            return console.log(error);
        }

        this.showAnswers();

    }

    showAnswers() {
        this.testNameElement = document.getElementById('test-name');
        this.testNameElement.innerText = this.quiz.test.name;

        this.userDataElement = document.getElementById('user-data');
        this.userDataElement.innerText = this.userInfo.fullName + ', ' + this.userInfo.email;

        this.questionsElement = document.getElementById('questions');

        this.quiz.test.questions.forEach((question, index) => {
            const questionElement = document.createElement('div');
            questionElement.className = 'question';

            const questionTitleElement = document.createElement('div');
            questionTitleElement.className = 'question-title';
            questionTitleElement.innerHTML = '<span>Вопрос ' + (index + 1) + ':</span> ' + question.question;

            const optionsElement = document.createElement('div');
            optionsElement.className = 'question-options';

            question.answers.forEach(answer => {
                const optionElement = document.createElement('div');
                optionElement.className = 'question-option';

                const inputId = 'answer-' + answer.id;
                const inputElement = document.createElement('input');
                inputElement.className = 'option-answer';
                inputElement.setAttribute('id', inputId);
                inputElement.setAttribute('type', 'radio');
                inputElement.setAttribute('name', 'answer');
                inputElement.setAttribute('disabled', 'disabled');

                const labelElement = document.createElement('label');
                labelElement.setAttribute('for', inputId);
                labelElement.innerText = answer.answer;

                if (answer.correct !== undefined) {
                    if (answer.correct) {
                        optionElement.classList.add('right');
                    } else {
                        optionElement.classList.add('wrong');
                    }
                }

                optionElement.appendChild(inputElement);
                optionElement.appendChild(labelElement);

                optionsElement.appendChild(optionElement);
            });

            questionElement.appendChild(questionTitleElement);
            questionElement.appendChild(optionsElement);
            this.questionsElement.appendChild(questionElement);

        });
    }
}