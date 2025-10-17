import React, { useEffect, useState, useRef } from 'react';
import './Statistics.css';
import Chart from 'chart.js/auto';

const Statistics = () => {
    const [contactFormData, setContactFormData] = useState([]);
    const chartRef = useRef(null);
    const chartInstance = useRef(null);

    // Retrieve data from local storage and update when contactFormData changes
    useEffect(() => {
        const data = JSON.parse(localStorage.getItem('contactFormData')) || [];
        setContactFormData(data);
    }, []);

    // Function to calculate statistics
    const calculateStatistics = () => {
        const totalSubmissions = contactFormData.length;

        // Initialize counts for each star rating
        const starCounts = [0, 0, 0, 0, 0];

        // Calculate star ratings count
        contactFormData.forEach(data => {
            starCounts[data.rating - 1]++; // Increment the count for the corresponding star rating
        });

        // Calculate average rating
        const totalRating = contactFormData.reduce((acc, curr) => acc + curr.rating, 0);
        const averageRating = totalRating / totalSubmissions || 0;

        // Return statistics
        return {
            totalSubmissions: totalSubmissions,
            starCounts: starCounts.reverse(), // Reverse the array to correct the order
            averageRating: averageRating.toFixed(2),
            // Add more statistics here if needed
        };
    };

    const statistics = calculateStatistics();

    // Function to create a chart
    const createChart = () => {
        const ctx = chartRef.current.getContext('2d');

        // Destroy the existing chart instance if it exists
        if (chartInstance.current) {
            chartInstance.current.destroy();
        }

        // Create the new chart instance for star ratings
        chartInstance.current = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['5-Star', '4-Star', '3-Star', '2-Star', '1-Star'],
                datasets: [{
                    label: 'Star Ratings',
                    data: statistics.starCounts,
                    backgroundColor: ['#007bff', '#28a745', '#ffc107', '#dc3545', '#ff8c00'],
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    title: {
                        display: true,
                    }
                },
                scales: {
                    y: {
                        max: 10
                    }
                }
            }
        });
    };

    useEffect(() => {
        createChart();
    }, [statistics]);

    return (
        <div className="statistics-container">
            <div className="title-text">Help Us Grow</div>
            <canvas ref={chartRef}></canvas>
            <div className="average-rating">Average Rating: {statistics.averageRating}</div>
        </div>
    );
};

export default Statistics;
