import { createClient } from 'redis';
import {user1, user2} from "./data.ts"

(async () => {
  const client = createClient();

  await client.connect();

  await client.del('noderedis:jsondata');
  await client.del('noderedis:jsondata2');

  await client.json.set('noderedis:jsondata', '$', user1);
  await client.json.set('noderedis:jsondata2', '$', user2);
  await client.json.set('noderedis:jsondata', '.name', 'Roberta Roxy');

  const wholeObject = await client.json.get('noderedis:jsondata');
  console.log(wholeObject);

  const results = await client.json.get('noderedis:jsondata', {
    path: [
      '.pets[1].name',
      '.pets[1].age'
    ]
  });

  console.log(results)

  await client.json.arrAppend('noderedis:jsondata', '.pets', {
    name: 'Robin',
    species: 'bird',
    age: 1,
    isMammal: false
  });

  const resultsAfterAppend = await client.json.get('noderedis:jsondata', {
    path: [
      '.pets[2].name',
      '.pets[2].age'
    ]
  });

  console.log(resultsAfterAppend);

  await client.quit();
})()
