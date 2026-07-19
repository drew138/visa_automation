module "api_activation" {
  source     = "./modules/api_activation"
  project_id = var.project_id
}

module "invoker_service_account" {
  source     = "./modules/invoker_service_account"
  depends_on = [module.api_activation]
}

module "reeschedule_visa_appointment" {
  source                = "./modules/scheduled_task"
  service_name          = "reeschedule-visa-appointment"
  recurrence            = "*/5 * * * *"
  docker_image          = var.docker_image
  location              = var.location
  service_account_email = module.invoker_service_account.service_account_email
  environment_variables = []
}
