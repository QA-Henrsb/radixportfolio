import http from 'k6/http';
import { check, sleep } from 'k6';

// Radix — Contact page controlled load test.
// Workload is intentionally limited (max 5 VUs) because the target is a
// third-party production environment.
export const options = {
  stages: [
    { duration: '10s', target: 2 },
    { duration: '20s', target: 5 },
    { duration: '10s', target: 0 },
  ],

  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<2000'],
  },
};

export default function () {
  const response = http.get('https://radixeng.com.br/contato');

  check(response, {
    'status is 200': (r) => r.status === 200,
    'response time is below 2s': (r) => r.timings.duration < 2000,
    'response contains expected content': (r) =>
      r.body.includes('Contato'),
  });

  sleep(1);
}
