function findSpaceship(map) {
    var lines = map.split('\n');

    for (var i = 0; i < lines.length; i++) {
        var x = lines[i].indexOf('X');
        
        if (x !== -1) {
          
            var y = lines.length - 1 - i;
            return [x, y];
        }
    }
    
    return "Spaceship lost forever.";
}