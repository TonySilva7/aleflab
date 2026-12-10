import { InMemoryActivityRepository } from "./InMemoryActivityRepository";
import { describeActivityRepositoryContract } from "./testing/activityRepositoryContract";

describeActivityRepositoryContract(
  "InMemoryActivityRepository",
  () => new InMemoryActivityRepository(),
);
