resource "aws_db_subnet_group" "aurora" {
  name        = "${local.name}-aurora"
  description = "Private subnets for the Aurora cluster"

  // [*] is a "splat": it takes every subnet in the list and pulls out its id
  subnet_ids = aws_subnet.private[*].id

  tags = { Name = "${local.name}-aurora" }
}

# Serverless = V1, Provisioned = V2. Final snapshot disabled for dev.
# 0 min capacity so instance is not always running to save money (we are broke)
# Apply immediately so we don't have to wait for a maintenance window to see changes. (only works for dev, not prod)
resource "aws_rds_cluster" "aurora" {
  cluster_identifier                  = "${local.name}-aurora"
  engine                              = "aurora-postgresql"
  engine_mode                         = "provisioned"
  engine_version                      = "17.11"
  database_name                       = "bonsai"
  master_username                     = "bonsai"
  manage_master_user_password         = true
  iam_database_authentication_enabled = true
  db_subnet_group_name                = aws_db_subnet_group.aurora.name
  vpc_security_group_ids              = [aws_security_group.aurora.id]
  skip_final_snapshot                 = true
  deletion_protection                 = false
  apply_immediately                   = true
  serverlessv2_scaling_configuration {
    min_capacity             = 0
    max_capacity             = 1
    seconds_until_auto_pause = 300 # pause after 5 minutes with no connections
  }

  tags = { Name = "${local.name}-aurora" }
}

resource "aws_rds_cluster_instance" "aurora" {
  identifier          = "${local.name}-aurora-1"
  cluster_identifier  = aws_rds_cluster.aurora.id
  instance_class      = "db.serverless"
  engine              = aws_rds_cluster.aurora.engine
  engine_version      = aws_rds_cluster.aurora.engine_version
  publicly_accessible = false

  tags = { Name = "${local.name}-aurora" }
}
