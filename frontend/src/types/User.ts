export class User {
  constructor(
    public id: number,
    public username: string,
    public firstName?: string,
    public lastName?: string,
    public email?: string,
    public deliveryFrequency?: string,
    public healthFocus?: string,
    public role?: string,
    public loyaltyPoints?: number,
    public joinedAt?: Date
  ) {}

  static fromJson(json: any): User {
    return new User(
      json.id,
      json.username,
      json.firstName,
      json.lastName,
      json.email,
      json.deliveryFrequency,
      json.healthFocus,
      json.role,
      json.loyaltyPoints,
      json.joinedAt
    );
  }
}
