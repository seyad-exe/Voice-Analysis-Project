import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const EmotionPieChart = ({ data }) => {
  if (!data) return null;

  const chartData = {
    labels: Object.keys(data), // ['happy', 'neutral', ...]
    datasets: [
      {
        data: Object.values(data), // [0.45, 0.30, ...]
        backgroundColor: [
          '#f00606', //  (Angry)
          '#437806', //  (Disgust)
          '#320148', // (Fear)
          '#ff009d', //  (Happy)
          '#34D399', //  (Neutral)
          '#3e68a2', // (Sad)
          '#f7f705', // (Surprise)
        ],
        borderWidth: 1,
      },
    ],
  };
  const options = {
    responsive: true,
    maintainAspectRatio: false, // IMPORTANT
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          boxWidth: 12,
          font: {
            size: 10,
          },
        },
      },
    },
  };
  return (
    <div className="flex flex-col items-center">
      <h3 className="text-center font-bold mb-2 text-gray-700">Emotion Probabilities</h3>
     <div className="w-14 h-14">
        <Pie data={chartData} />
</div>
    </div>
  );
};

export default EmotionPieChart;