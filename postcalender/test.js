function testAddEvent() {
    const oldLength = events.length;

    addEvent("2026-08-20", "Test Post");

    console.assert(
        events.length === oldLength + 1,
        "Event was not added correctly"
    );
}

function testDeleteEvent() {
    const event = events[events.length - 1];

    deleteEvent(event.id);

    console.assert(
        !events.some(e => e.id === event.id),
        "Event was not deleted correctly"
    );
}

testAddEvent();
testDeleteEvent();

console.log("All tests completed.");