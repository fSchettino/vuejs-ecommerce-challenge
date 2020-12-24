export function setVenueInformation(state, venueInformation) {
  state.venueInformation = venueInformation;
}

export function setVenueEventsCount(state, venueEventsCount) {
  state.venueEventsCount = venueEventsCount;
}

export function venueError(state, errorMessage) {
  state.error = true;
  state.errorMessage = errorMessage;
  state.venueInformation = {};
  state.venueEventsCount = 0;
}
