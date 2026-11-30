import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '5s', target: 5 },
    { duration: '5s', target: 50 },
    { duration: '10s', target: 50 },
    { duration: '5s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(99)<2000'],
  },
};

export default function () {
  const res = http.get('http://localhost:3000/api/jobs');
  check(res, { 'status ok': (r) => r.status === 200 });
  sleep(1);
}