import { Page, Locator } from "@playwright/test";

export class ActionPage {
  readonly page: Page;
  readonly reescheduleAppointmentAccordion: Locator;
  readonly reescheduleAppointmentButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.reescheduleAppointmentAccordion = page.getByRole("tab", {
      name: " Reschedule Appointment",
    });
    this.reescheduleAppointmentButton = page.getByRole("link", {
      name: "Reschedule Appointment",
    });
  }

  async reescheduleAppointment() {
    await this.reescheduleAppointmentAccordion.click();
    await this.reescheduleAppointmentButton.click();
  }
}
