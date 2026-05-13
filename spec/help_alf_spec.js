describe('ALF', function() {
    it('sollte "Spaceship lost forever." zurueckgeben, wenn kein X auf der Karte ist', function() {
        expect(findSpaceship("...")).toEqual("Spaceship lost forever.");
    });
});