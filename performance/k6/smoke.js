import http from 'k6/http';
import { check, sleep } from 'k6';

// Radix — Contact page smoke test (minimal workload against production).
export const options = {
  vus: 1,
  iterations: 3,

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
