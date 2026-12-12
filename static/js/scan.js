const ctx = document.getElementById('emissionChart').getContext('2d');
const emissionChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Transport',
        data: [0.9, 0.85, 0.8, 0.88, 0.87, 0.85],
        borderColor: '#ff4e4e',
        backgroundColor: 'transparent',
        tension: 0.4
      },
      {
        label: 'Electricity',
        data: [0.8, 0.75, 0.72, 0.7, 0.74, 0.73],
        borderColor: '#f1c40f',
        backgroundColor: 'transparent',
        tension: 0.4
      },
      {
        label: 'Food',
        data: [0.7, 0.68, 0.65, 0.5, 0.55, 0.6],
        borderColor: '#ff9f43',
        backgroundColor: 'transparent',
        tension: 0.4
      },
      {
        label: 'E-commerce',
        data: [0.4, 0.35, 0.3, 0.3, 0.3, 0.3],
        borderColor: '#2ecc71',
        backgroundColor: 'transparent',
        tension: 0.4
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        labels: { color: '#fff' }
      }
    },
    scales: {
      x: {
        ticks: { color: '#ccc' }
      },
      y: {
        ticks: { color: '#ccc' }
      }
    }
  }
});
const pieCtx = document.getElementById('pieChart').getContext('2d');
const pieChart = new Chart(pieCtx, {
  type: 'pie',
  data: {
    labels: ['Transport', 'Electricity', 'Food', 'E-commerce'],
    datasets: [{
      label: 'Emissions Share',
      data: [33, 29, 25, 13],
      backgroundColor: ['#ff4e4e', '#f1c40f', '#ff9f43', '#2ecc71'],
      borderWidth: 1
    }]
  },
  options: {
    plugins: {
      legend: {
        labels: {
          color: '#fff'
        }
      }
    }
  }
});
const barCtx = document.getElementById('barChart').getContext('2d');
const barChart = new Chart(barCtx, {
  type: 'bar',
  data: {
    labels: ['Transport', 'Electricity', 'Food', 'E-commerce'],
    datasets: [{
      label: 'Current Emissions (tons)',
      data: [0.8, 0.7, 0.6, 0.3],
      backgroundColor: ['#ff4e4e', '#f1c40f', '#ff9f43', '#2ecc71']
    }]
  },
  options: {
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: {
        ticks: { color: '#fff' }
      },
      y: {
        ticks: { color: '#fff' }
      }
    }
  }
  
});