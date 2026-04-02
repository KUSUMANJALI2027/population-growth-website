// Exponential Growth Chart
const expCtx = document.getElementById('expChart');

new Chart(expCtx, {
    type: 'line',
    data: {
        labels: [0,1,2,3,4,5,6,7,8,9],
        datasets: [{
            label: 'Exponential Growth',
            data: [1,2,4,8,16,32,64,128,256,512],
            borderWidth: 2,
            fill: false
        }]
    },
    options: {
        responsive: true
    }
});


// Logistic Growth Chart
const logCtx = document.getElementById('logChart');

new Chart(logCtx, {
    type: 'line',
    data: {
        labels: [0,1,2,3,4,5,6,7,8,9],
        datasets: [{
            label: 'Logistic Growth',
            data: [1,3,7,15,30,50,70,85,95,100],
            borderWidth: 2,
            fill: false
        }]
    },
    options: {
        responsive: true
    }
});