//sets up a network listener
async function monitorReferral(page, expectedDomain) {
    let referralDetected = false;

    page.on('request', request => {
        //returns true if a request was made to energymadeeasy
        if (request.url().includes(expectedDomain)) {
            referralDetected = true;
        }
    });


    return () => referralDetected;
}

module.exports = { monitorReferral };