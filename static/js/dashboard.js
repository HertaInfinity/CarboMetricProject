
  let walletPoints = 0;

  function addActivity() {
    const dropdown = document.getElementById('activity-dropdown');
    const selectedActivity = dropdown.value;
    const activityList = document.getElementById('activity-list');

    if (!selectedActivity) return;

    let points = 0;
    switch (selectedActivity) {
      case 'Used Bicycle': points = 15; break;
      case 'Planted Tree': points = 20; break;
      case 'Avoided Plastic': points = 10; break;
      case 'Carpool Ride': points = 12; break;
      case 'Recycled Waste': points = 8; break;
      case 'Used Public Transport': points = 14; break;
      default: points = 0;
    }

    // Update activity list
    const li = document.createElement('li');
    li.textContent = `${selectedActivity} (+${points} pts)`;
    activityList.appendChild(li);

    // Update wallet points
    walletPoints += points;
    document.querySelector('#wallet-points span').textContent = walletPoints;

    // Reset dropdown
    dropdown.selectedIndex = 0;
  }
  
  let carbonEmission = 0; // in kg

  function addActivity() {
    const dropdown = document.getElementById('activity-dropdown');
    const selectedActivity = dropdown.value;
    const activityList = document.getElementById('activity-list');

    if (!selectedActivity) return;

    let points = 0;
    let emission = 0;

    switch (selectedActivity) {
      case 'Used Bicycle': points = 15; emission = 0.2; break;
      case 'Planted Tree': points = 20; emission = -1.5; break; // tree reduces CO₂
      case 'Avoided Plastic': points = 10; emission = -0.5; break;
      case 'Carpool Ride': points = 12; emission = 0.3; break;
      case 'Recycled Waste': points = 8; emission = -0.2; break;
      case 'Used Public Transport': points = 14; emission = 0.4; break;
      default: points = 0;
    }

    // Update activity list
    const li = document.createElement('li');
    li.textContent = `${selectedActivity} (+${points} pts, ${emission > 0 ? '+' : ''}${emission} kg CO₂)`;
    activityList.appendChild(li);

    // Update wallet values
    walletPoints += points;
    carbonEmission += emission;

    // Ensure emission does not go negative
    if (carbonEmission < 0) carbonEmission = 0;

    document.querySelector('#wallet-points span').textContent = walletPoints;
    document.querySelector('#carbon-emission span').textContent = carbonEmission.toFixed(2);

    // Reset dropdown
    dropdown.selectedIndex = 0;
  }



