// fetch is global in Node v18+

const BASE_URL = 'http://localhost:5001/api';

async function testBackend() {
  console.log('--- Starting Backend Tests ---');
  
  // 1. Signup Client
  console.log('\n1. Testing Signup (Client)...');
  const clientUser = {
    name: 'Test Client',
    email: `client${Date.now()}@test.com`,
    password: 'password123',
    role: 'client'
  };
  
  let res = await fetch(`${BASE_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(clientUser)
  });
  
  if (!res.ok) {
    const text = await res.text();
    console.error('Signup failed', res.status, res.statusText, text);
    return;
  }
  const clientData = await res.json();
  console.log('Client Signup Success:', clientData.email);
  const clientToken = clientData.token;

  // 2. Signup Freelancer
  console.log('\n2. Testing Signup (Freelancer)...');
  const freelancerUser = {
    name: 'Test Freelancer',
    email: `freelancer${Date.now()}@test.com`,
    password: 'password123',
    role: 'freelancer'
  };
  
  res = await fetch(`${BASE_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(freelancerUser)
  });
  
  if (!res.ok) {
    console.error('Signup failed', await res.text());
    return;
  }
  const freelancerData = await res.json();
  console.log('Freelancer Signup Success:', freelancerData.email);
  const freelancerToken = freelancerData.token;

  // 3. Post Job (Client)
  console.log('\n3. Testing Post Job...');
  const jobPayload = {
    title: 'Test Job',
    description: 'This is a test job',
    budget: 500,
    duration: '1 week'
  };

  res = await fetch(`${BASE_URL}/jobs`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${clientToken}`
    },
    body: JSON.stringify(jobPayload)
  });

  if (!res.ok) {
    console.error('Post Job failed', await res.text());
    return;
  }
  const jobData = await res.json();
  console.log('Job Posted Success:', jobData.title);
  const jobId = jobData._id;

  // 4. Get Jobs (Public)
  console.log('\n4. Testing Get Jobs...');
  res = await fetch(`${BASE_URL}/jobs`);
  const jobs = await res.json();
  console.log('Get Jobs Success, count:', jobs.length);

  // 5. Apply for Job (Freelancer)
  console.log('\n5. Testing Apply for Job...');
  const proposalPayload = {
    coverLetter: 'I am the best',
    bidAmount: 450
  };

  res = await fetch(`${BASE_URL}/proposals/${jobId}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${freelancerToken}`
    },
    body: JSON.stringify(proposalPayload)
  });

  if (!res.ok) {
    console.error('Apply failed', await res.text());
    return;
  }
  const proposalData = await res.json();
  console.log('Proposal Submitted Success:', proposalData._id);

  console.log('\n--- Tests Completed Successfully ---');
}

testBackend().catch(console.error);
