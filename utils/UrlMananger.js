export class UrlMananger {

    static getQueryParams() {
        const qs = window.location.hash.split('+').join(' ');

        let params = {},
            tokens,
            re = /[?&]([^=]+)=([^&]*)/g;

        while (tokens = re.exec(qs)) {
            params[decodeURIComponent(tokens[1])] = decodeURIComponent(tokens[2]);
        }

        return params;
    }

    static checkUserData () {
        const userDataJson = sessionStorage.getItem('userData');
        const userData = JSON.parse(userDataJson);

        if (userData) {
            const name = userData.name;
            const lastName = userData.lastName;
            const email = userData.email;
            if (!name || !lastName || !email) {
                location.href = 'index.html';
            }
        } else {
            location.href = 'index.html';
        }
    }
}