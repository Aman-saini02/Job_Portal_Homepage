document.addEventListener("DOMContentLoaded", function () {

    const searchForm = document.getElementById("searchForm");
    const jobContainer = document.getElementById("jobContainer");

    const jobs = [
        { title: "Frontend Developer", location: "Ambala", company: "Amazon", experience: "1-3 Years" },
        { title: "Software Engineer", location: "Bangalore", company: "Google", experience: "3-5 Years" },
        { title: "Backend Developer", location: "Delhi", company: "Microsoft", experience: "Fresher" },
        { title: "Data Analyst", location: "Gurgaon", company: "TCS", experience: "1-3 Years" },
        { title: "Full Stack Developer", location: "Pune", company: "Infosys", experience: "5+ Years" }
    ];

    displayJobs(jobs);

    searchForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const title = document.getElementById("searchTitle").value.toLowerCase();
        const location = document.getElementById("searchLocation").value.toLowerCase();
        const company = document.getElementById("searchCompany").value.toLowerCase();
        const experience = document.getElementById("searchExperience").value;

        const filteredJobs = jobs.filter(job =>
            job.title.toLowerCase().includes(title) &&
            job.location.toLowerCase().includes(location) &&
            job.company.toLowerCase().includes(company) &&
            (experience === "" || job.experience === experience)
        );

        displayJobs(filteredJobs);
    });

    function displayJobs(jobList) {
        jobContainer.innerHTML = "";

        if (jobList.length === 0) {
            jobContainer.innerHTML = "<p>No jobs found.</p>";
            return;
        }

        jobList.forEach(job => {
            const card = document.createElement("div");
            card.classList.add("job-card");

            card.innerHTML = `
                <h3>${job.title}</h3>
                <p><b>Company:</b> ${job.company}</p>
                <p><b>Location:</b> ${job.location}</p>
                <p><b>Experience:</b> ${job.experience}</p>
                <button onclick="alert('Application Submitted Successfully!')">Apply</button>
            `;

            jobContainer.appendChild(card);
        });
    }

});