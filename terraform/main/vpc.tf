// Pull the list of available availability zones in the current region
data "aws_availability_zones" "available" {
  state = "available"
}

resource "aws_vpc" "main" {
  cidr_block = "10.0.0.0/16"

  // Let AWS's built-in DNS work inside the VPC, so names like the Aurora
  // endpoint (bonsai-dev-db.cluster-xxxx.rds.amazonaws.com) resolve to private IPs.
  enable_dns_support   = true
  enable_dns_hostnames = true

  tags = { Name = "${local.name}-vpc" }
}

//   n = 0 -> 10.0.0.0/24,  n = 1 -> 10.0.1.0/24
resource "aws_subnet" "private" {
  count             = 2
  vpc_id            = aws_vpc.main.id
  availability_zone = data.aws_availability_zones.available.names[count.index]
  cidr_block        = cidrsubnet(aws_vpc.main.cidr_block, 8, count.index)

  tags = { Name = "${local.name}-private-${data.aws_availability_zones.available.names[count.index]}" }
}

resource "aws_route_table" "private" {
  vpc_id = aws_vpc.main.id

  tags = { Name = "${local.name}-private" }
}

// Attach the route table to each subnet. Without this, subnets silently use the
// VPC's default "main" route table, which is easy to change by accident later.
resource "aws_route_table_association" "private" {
  count          = 2
  subnet_id      = aws_subnet.private[count.index].id
  route_table_id = aws_route_table.private.id
}
