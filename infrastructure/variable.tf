variable "project_id" {
  type        = string
  description = "Google Cloud project id"
}

variable "location" {
  type        = string
  default     = "southamerica-east1"
  description = "Google cloud location"
}

variable "docker_image" {
  type        = string
  description = "Docker image to deploy in cloud run"
}

