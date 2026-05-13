describe('ALF', function() {
    it('sollte "Spaceship lost forever." zurueckgeben, wenn kein X auf der Karte ist', function() {
        expect(findSpaceship("...")).toEqual("Spaceship lost forever.");
    });

    it('sollte [0, 0] zurueckgeben, wenn das Raumschiff am Startpunkt (X) ist', function() {
        expect(findSpaceship("X")).toEqual([0, 0]);
    });
});


