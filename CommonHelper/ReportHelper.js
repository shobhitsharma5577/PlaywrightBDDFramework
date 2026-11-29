const report = require("multiple-cucumber-html-reporter");

report.generate({
    jsonDir: "./test-results/",
    reportPath: "./test-results/multi_html.html",
    reportName: "6s Automation Report",
    metadata: {
        browser: {
            name: "chrome",
            version: "60",
        },
        device: "Shobhit-PC",
        platform: {
            name: "Window",
            version: "11",
        },
    },
    customData: {
        title: "Run info",
        data: [
            { label: "Project", value: "6s Automation Application" },
            { label: "Release", value: "1.2.3" },
            { label: "Cycle", value: "B11221.34321" },
            { label: "Execution Start Time", value: "May 29th 2025, 02:31 PM IST" },
            { label: "Execution End Time", value: "May 29th 2025, 02:31 PM ST" },
        ],
    },
});