describe('ALF', function() {
    it('sollte "Spaceship lost forever." zurueckgeben, wenn kein X auf der Karte ist', function() {
        expect(findSpaceship("...")).toEqual("Spaceship lost forever.");
    });

    it('sollte [0, 0] zurueckgeben, wenn das Raumschiff am Startpunkt (X) ist', function() {
        expect(findSpaceship("X")).toEqual([0, 0]);
    });

    it('sollte [1, 0] zurueckgeben, wenn das Raumschiff ein Feld nach rechts verschoben ist (.X)', function() {
        expect(findSpaceship(".X")).toEqual([1, 0]);
    });

    it('sollte [0, 1] zurueckgeben, wenn das Raumschiff ein Feld nach oben verschoben ist (X\\n.)', function() {
        expect(findSpaceship("X\n.")).toEqual([0, 1]);
    });

    it('sollte die korrekten Koordinaten in einer komplexen Karte finden', function() {
        var complexMap = "....\n....\n.X..\n....";
        // . . . . (y=3)
        // . . . . (y=2)
        // . X . . (y=1) 
        // . . . . (y=0)
        expect(findSpaceship(complexMap)).toEqual([1, 1]);
    });


});


