require('dotenv').config();
const axios = require('axios');

axios.get(`${process.env.TMDB_BASE_URL}/movie/popular?api_key=${process.env.TMDB_API_KEY}`)
  .then(response => {
    console.log(response.data.results);
  })
  .catch(error => {
    console.log('Something went wrong:', error.message);
  });