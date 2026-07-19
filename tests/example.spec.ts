import { test } from "@playwright/test";
import { SignInPage } from "../pages/SignInPage";
import { GroupsPage } from "../pages/GroupsPage";
import { ActionPage } from "../pages/ActionPage";
import { ScheduleAppointmentsPage } from "../pages/ScheduleAppointmentsPage";

test("testing sht", async ({ browser }) => {
  const context = await browser.newContext({
    recordVideo: { dir: "videos/" }, // Save videos in the 'videos' directory
  });
  const page = await context.newPage();
  const signInPage = new SignInPage(page);
  const groupsPage = new GroupsPage(page);
  const actionPage = new ActionPage(page);
  const scheduleAppointmentsPage = new ScheduleAppointmentsPage(page);

  await signInPage.navigate();
  await signInPage.login("", "");
  const ascAppointmentDateTime = await groupsPage.getASCAppointmentDateTime();
  const consularAppointmentDateTime =
    await groupsPage.getConsularAppointmentDateTime();
  await groupsPage.continue();
  await actionPage.reescheduleAppointment();
  await scheduleAppointmentsPage.reescheduleAppointment(
    consularAppointmentDateTime,
    ascAppointmentDateTime,
  );
});
