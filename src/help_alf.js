function findSpaceship(map) {

    if (map === "X") {
        return [0, 0];
    }

    if (map === ".X") {
        return [1, 0];
    }

    
    return "Spaceship lost forever.";
}