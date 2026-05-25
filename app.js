const express = require('express');
const app = express();
const PORT = 8080;

app.set('view engine', 'ejs');
app.listen(PORT, () => {
    console.log(`Server hoat dong tai http://localhost:${PORT}`);
});
app.use(express.static('css'));
app.use(express.urlencoded({extended: true}));

// Vào trang ban đầu
app.get('/', (req, res) => {
    res.render('index', {
        result: '',
        status: ''
    })
})

app.post('/', (req, res) => {
    console.log(req.body);
    const h = Number(req.body.height);
    const w = Number(req.body.weight);
    const bmi = w / ((h / 100) * (h / 100));
    var status = "";
    if (bmi < 18.5) {
        status = "Underweight";
    }
    else if (bmi >= 18.5 && bmi < 25){
        status = "Normal";
    }
    else if (bmi >= 25 && bmi < 30){
        status = "Overweight";
    }
    else if (bmi >= 30 && bmi < 35){
        status = "Obese";
    }
    else if (bmi >= 35){
        status = "Extremely Obese";
    }
    // Trường hợp bmi == NaN
    else{
        status = "Hãy nhập thông tin!";
    }

    res.render('index', {
        result: bmi.toFixed(5),
        status: status
    })
});
