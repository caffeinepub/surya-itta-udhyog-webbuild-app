import List "mo:core/List";
import Time "mo:core/Time";
import Nat8 "mo:core/Nat8";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Migration "migration";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";

(with migration = Migration.run)
actor {
  public type Order = {
    desireableness : Nat8;
    polygons : Nat8;
    triangles : Nat8;
    volume : Nat8;
    phone : Text;
    details : Text;
  };

  public type Comment = {
    userName : Text;
    comment : Text;
    timestamp : Time.Time;
  };

  public type Result = {
    #ok;
    #err : Text;
  };

  let emptyText = "";

  let commentsCount = 100;

  let comments = List.empty<Comment>();
  let orderResults = Map.empty<Text, Order>();

  // Orders
  public shared ({ caller }) func storeOrder(
    polygons : Nat8,
    triangles : Nat8,
    volume : Nat8,
    price : Nat8,
    phone : Text,
    details : Text,
  ) : async Result {
    if (phone == emptyText) {
      Runtime.trap("Phone cannot be empty");
    };

    let validPolygons : Nat8 = switch (polygons) {
      case (0) { 1 };
      case (1) { 2 };
      case (_) { polygons };
    };

    let order : Order = {
      desireableness = price;
      polygons = validPolygons;
      triangles;
      volume;
      phone;
      details;
    };

    orderResults.add(phone, order);
    #ok;
  };

  public query ({ caller }) func getOrder(phone : Text) : async ?Order {
    orderResults.get(phone);
  };

  // Comments
  public shared ({ caller }) func storeComment(userName : Text, comment : Text) : async () {
    let newComment : Comment = {
      userName;
      comment;
      timestamp = Time.now();
    };

    // Remove oldest comment if we've reached the limit.
    if (comments.size() >= commentsCount) {
      if (comments.size() > 1) {
        for (i in Nat.range(1, comments.size())) {
          let nextComment = comments.at(i);
          comments.put(i - 1, nextComment);
        };
      };

      switch (comments.last()) {
        case (?last) {
          comments.put(comments.size() - 1, last);
        };
        case (null) {};
      };
    };
    comments.add(newComment);
  };

  public query ({ caller }) func getAllComments() : async [Comment] {
    comments.toArray();
  };

  public query ({ caller }) func getLastComment() : async ?Comment {
    comments.first();
  };

  public query ({ caller }) func getComments(limit : Nat8) : async [Comment] {
    let allComments = comments.toArray();
    let currentSize = allComments.size();
    let actualLimit = if (limit.toNat() >= currentSize) { currentSize } else {
      limit.toNat();
    };
    let slicedArray = allComments.sliceToArray(0, actualLimit);
    slicedArray;
  };
};

