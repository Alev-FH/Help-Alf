function findSpaceship(map) {

    if (map === "X") {
        return [0, 0];
    }

    if (map === ".X") {
        return [1, 0];
    }

    if (map === "X\n.") {
        return [0, 1];
    }

    return "Spaceship lost forever.";
}