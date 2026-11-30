const tripsEndpoint = 'http://localhost:3000/api/trips';

const travel = async (req, res) => {
    try {
        const response = await fetch(tripsEndpoint, {
            method: 'GET',
            headers: {
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const trips = await response.json();

        res.render('travel', {
            title: 'Travlr Getaways',
            trips: trips
        });

    } catch (err) {
        console.error('Error retrieving trips:', err);
        res.status(500).send('Unable to retrieve trips.');
    }
};

module.exports = {
    travel
};
