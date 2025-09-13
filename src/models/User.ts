import { Model } from "objection";

export class User extends Model {
  id!: string;
  name!: string;
  email!: string;
  password!: string;

  static tableName: string = "users";

  public static async create(userData: Partial<User>) {
    return this.query().insert(userData).returning("*");
  }

  public static async findOne(userData: Partial<User>) {
    const query = this.query();
    if (userData.email) {
      query.where("email", userData.email);
    }
    if (userData.id) {
      query.where("id", userData.id);
    }
    return query.first();
  }
}
