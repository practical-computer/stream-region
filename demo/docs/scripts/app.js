import "./example-code-block.js"
import "../../../src/stream-region.js"
import "../../../src/navigation-api-event-handler.js"
import "baseline-status"

const stepperContainers = document.querySelectorAll('.stepper-container');
const stepperContentPanels = document.querySelectorAll('[data-step]');

stepperContainers.forEach((stepperContainer) => {
  stepperContainer.addEventListener('wa-step-change', event => {
    stepperContentPanels.forEach(panel => {
      panel.hidden = panel.dataset.step !== event.detail.name;
    });
  })
});
