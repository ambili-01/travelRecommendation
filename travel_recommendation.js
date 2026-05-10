async function searchRecommendation() {

    const keyword =
        document.getElementById('searchInput')
        .value
        .toLowerCase();

    const response =
        await fetch(
            'travel_recommendation_api.json'
        );

    const data =
        await response.json();

    console.log(data);

    let results = [];

    if (keyword === 'beach' ||
        keyword === 'beaches') {

        results = data.beaches;

    }

    else if (keyword === 'temple' ||
             keyword === 'temples') {

        results = data.temples;

    }

    else if (keyword === 'country' ||
             keyword === 'countries') {

        results = data.countries;

    }

    displayResults(results);
}

function displayResults(results) {

    const resultsDiv =
        document.getElementById('results');

    resultsDiv.innerHTML = '';

    results.forEach(place => {

        resultsDiv.innerHTML += `

        <div class="card">

            <img src="${place.imageUrl}"
                alt="${place.name}">

            <h3>${place.name}</h3>

            <p>${place.description}</p>

        </div>

        `;
    });
}

function clearResults() {

    document.getElementById('results')
        .innerHTML = '';

    document.getElementById('searchInput')
        .value = '';
}