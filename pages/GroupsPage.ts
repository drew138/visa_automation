import { Page, Locator } from "@playwright/test";
import { Temporal } from "@js-temporal/polyfill";

export class GroupsPage {
  readonly page: Page;
  readonly consultarAppointmentParagraph: Locator;
  readonly ASCAppointmentParagraph: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.consultarAppointmentParagraph = page.locator(
      'p[class="consular-appt"]',
    );
    this.ASCAppointmentParagraph = page.locator('p[class="asc-appt"]').first();
    this.continueButton = page.getByRole("link", { name: "Continue" }).first();
  }

  async getConsularAppointmentDateTime(): Promise<Temporal.PlainDateTime> {
    const consularAppointmentParagrap =
      await this.consultarAppointmentParagraph.innerText();
    return this.parseHumanReadableDate(
      this.cleanString(consularAppointmentParagrap),
    );
  }

  async getASCAppointmentDateTime(): Promise<Temporal.PlainDateTime> {
    const ascAppointmentParagrap =
      await this.ASCAppointmentParagraph.innerText();
    return this.parseHumanReadableDate(
      this.cleanString(ascAppointmentParagrap),
    );
  }

  async continue() {
    await this.continueButton.click();
  }

  private cleanString(paragraph: string): string {
    return paragraph
      .replace(/^ASC Appointment:/, "")
      .replace(/^Consular Appointment:/, "")
      .replace(/BOGOTA local time at Bogota ASC —  get directions$/, "")
      .replace(/Bogota local time at Bogota —  get directions$/, "")
      .replace(/,/g, "")
      .trim();
  }

  private parseHumanReadableDate(dateTime: string): Temporal.PlainDateTime {
    const monthMap: { [key: string]: number } = {
      January: 1,
      February: 2,
      March: 3,
      April: 4,
      May: 5,
      June: 6,
      July: 7,
      August: 8,
      September: 9,
      October: 10,
      November: 11,
      December: 12,
    };
    const [day, monthName, year, time] = dateTime.split(" ");
    const [hour, minute] = time.split(":").map(Number);
    const temporalDateTime = new Temporal.PlainDateTime(
      Number(year),
      monthMap[monthName],
      Number(day),
      hour,
      minute,
    );
    return temporalDateTime;
  }
}
