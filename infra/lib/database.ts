import * as dsql from '@aws-cdk/aws-dsql-alpha';
import type { RemovalPolicy } from 'aws-cdk-lib';
import { Construct } from 'constructs';

export interface DatabaseProps {
  readonly stage: string;
  readonly isProd: boolean;
  readonly removalPolicy: RemovalPolicy;
}

/**
 * Aurora DSQL cluster (PostgreSQL-compatible, serverless, no VPC). No AWS
 * Backup plan: AWS Backup refuses to back up an idle DSQL cluster, and an
 * unused cluster is idle, so every daily job failed. Production relies on
 * deletion protection and resource retention. Schema migrations are applied by
 * `npm run db:migrate`.
 */
export class Database extends Construct {
  readonly cluster: dsql.Cluster;

  constructor(scope: Construct, id: string, props: DatabaseProps) {
    super(scope, id);

    this.cluster = new dsql.Cluster(this, 'Cluster', {
      clusterName: `planning-manager-${props.stage}`,
      deletionProtection: props.isProd,
      removalPolicy: props.removalPolicy,
    });
  }
}
