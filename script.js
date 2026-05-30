document.getElementById('searchButton').addEventListener('click', () => {
  const list = document.getElementById('jobList');
  list.innerHTML = '<li>Loading jobs...</li>';
  fetch('https://remotejobs.org/api/v1/jobs?q=quality%20assurance&limit=20')
    .then((response) => response.json())
    .then((data) => {
      list.innerHTML = '';
      const jobs = data.data || [];
      jobs.forEach((job) => {
        // Filter out jobs with Israel in location
        const loc = job.location || '';
        if (/israel/i.test(loc)) {
          return;
        }
        const li = document.createElement('li');
        li.innerHTML =
          '<strong>' +
          job.title +
          '</strong> at ' +
          job.company.name +
          ' – ' +
          (job.location || 'Remote') +
          ' | <a href="' +
          job.apply_url +
          '" target="_blank">Apply</a>';
        list.appendChild(li);
      });
      if (list.childNodes.length === 0) {
        list.innerHTML = '<li>No remote QA jobs found at the moment.</li>';
      }
    })
    .catch((error) => {
      console.error('Error fetching jobs:', error);
      list.innerHTML = '<li>Failed to fetch jobs. Please try again later.</li>';
    });
});
