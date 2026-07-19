import { Page, Locator } from "@playwright/test";
import { Temporal } from "@js-temporal/polyfill";

export class ScheduleAppointmentsPage {
  readonly page: Page;

  readonly consularDateOfAppointment: Locator;
  readonly consularTimeOfAppointment: Locator;
  readonly ascDateOfAppointment: Locator;
  readonly ascTimeOfAppointment: Locator;

  readonly calendarNextMonthButton: Locator;
  readonly calendarCurrentYear: Locator;
  readonly calendarCurrentMonth: Locator;
  readonly calendarAvailableDays: Locator;
  readonly reescheduleButton: Locator;
  readonly closeButton: Locator;
  readonly confirmButton: Locator;
  readonly monthMap: { [key: string]: number } = {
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

  constructor(page: Page) {
    this.page = page;
    this.consularDateOfAppointment = page.locator(
      'input[name="appointments[consulate_appointment][date]"]',
    );
    this.consularTimeOfAppointment = page.locator(
      'select[name="appointments[consulate_appointment][time]"]',
    );
    this.ascDateOfAppointment = page.locator(
      'input[name="appointments[asc_appointment][date]"]',
    );
    this.ascTimeOfAppointment = page.locator(
      'select[name="appointments[asc_appointment][time]"]',
    );
    this.calendarNextMonthButton = this.page.getByTitle("Next");
    const calendarNextMonth = page.locator(
      'div[class="ui-datepicker-group ui-datepicker-group-last"]',
    );
    this.calendarCurrentYear = calendarNextMonth.locator(
      'span[class="ui-datepicker-year"]',
    );
    this.calendarCurrentMonth = calendarNextMonth.locator(
      'span[class="ui-datepicker-month"]',
    );
    this.calendarAvailableDays = calendarNextMonth.locator(
      'a[class="ui-state-default"]',
    );
    this.reescheduleButton = page.locator('input[id="appointments_submit"]');
    this.closeButton = page.locator('a[class="button secondary"]');
    this.confirmButton = page.locator('a[class="button alert"]');
  }

  async selectCalendar(
    appointmentDateInput: Locator,
    appointmentTimeInput: Locator,
  ): Promise<Temporal.PlainDateTime> {
    await appointmentDateInput.waitFor({ state: "attached" });
    await appointmentTimeInput.waitFor({ state: "attached" });
    await appointmentDateInput.click();

    while ((await this.calendarAvailableDays.count()) === 0)
      await this.calendarNextMonthButton.click();

    const year = await this.calendarCurrentYear.innerText();

    const month = await this.calendarCurrentMonth.innerText();

    const day = await this.calendarAvailableDays.first().innerText();

    console.log(year);
    console.log(month);
    console.log(day);

    await this.calendarAvailableDays.first().click();

    const option = await appointmentTimeInput
      .locator("option")
      .nth(1)
      .innerText();

    await appointmentTimeInput.selectOption(option);

    console.log("option", option);

    return this.buildPlainDateTime(year, month, day, option);
  }

  buildPlainDateTime(
    year: string,
    month: string,
    day: string,
    time: string,
  ): Temporal.PlainDateTime {
    const [hour, minute] = time.split(":").map(Number);
    const temporalDateTime = new Temporal.PlainDateTime(
      Number(year),
      this.monthMap[month],
      Number(day),
      hour,
      minute,
    );
    return temporalDateTime;
  }

  async reescheduleAppointment(
    currentConsularDateTime: Temporal.PlainDateTime,
    currentASCDateTime: Temporal.PlainDateTime,
  ) {
    console.log(currentConsularDateTime.toString());
    console.log(currentASCDateTime.toString());

    const consularDateTime = await this.selectCalendar(
      this.consularDateOfAppointment,
      this.consularTimeOfAppointment,
    );
    console.log(consularDateTime.toString());
    const ascDateTime = await this.selectCalendar(
      this.ascDateOfAppointment,
      this.ascTimeOfAppointment,
    );
    console.log(ascDateTime.toString());
    if (
      Temporal.PlainDateTime.compare(
        consularDateTime,
        currentConsularDateTime,
      ) === -1 &&
      Temporal.PlainDateTime.compare(ascDateTime, currentASCDateTime) === -1
    ) {
      await this.reescheduleButton.click();
      await this.confirmButton.click();
      console.log("Reescheduled");
    } else {
      await this.closeButton.click();
      console.log("Didnt Reeschedule");
    }
  }
}
