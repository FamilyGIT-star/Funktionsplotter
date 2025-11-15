document.addEventListener('DOMContentLoaded', () => {
    const functionInput = document.getElementById('function-input');
    const plotButton = document.getElementById('plot-button');
    const ctx = document.getElementById('myChart').getContext('2d');
    let chart;

    plotButton.addEventListener('click', () => {
        const expression = functionInput.value;
        if (expression) {
            plotFunction(expression);
        }
    });

    function plotFunction(expression) {
        try {
            const node = math.parse(expression);
            const code = node.compile();

            const xValues = [];
            const yValues = [];
            for (let x = -10; x <= 10; x += 0.5) {
                xValues.push(x);
                yValues.push(code.evaluate({ x: x }));
            }

            if (chart) {
                chart.destroy();
            }

            chart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: xValues,
                    datasets: [{
                        label: `f(x) = ${expression}`,
                        data: yValues,
                        borderColor: 'rgba(75, 192, 192, 1)',
                        borderWidth: 1,
                        fill: false,
                        tension: 0.4
                    }]
                },
                options: {
                    scales: {
                        x: {
                            title: {
                                display: true,
                                text: 'x'
                            }
                        },
                        y: {
                            title: {
                                display: true,
                                text: 'f(x)'
                            }
                        }
                    }
                }
            });
        } catch (error) {
            alert('Ungültige Funktion. Bitte überprüfen Sie Ihre Eingabe.');
            console.error(error);
        }
    }
});
