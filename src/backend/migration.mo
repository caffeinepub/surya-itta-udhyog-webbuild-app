import Map "mo:core/Map";
import List "mo:core/List";
import Nat8 "mo:core/Nat8";
import Text "mo:core/Text";
import Time "mo:core/Time";

module {
  type OldActor = {};
  type Order = {
    desireableness : Nat8;
    polygons : Nat8;
    triangles : Nat8;
    volume : Nat8;
    phone : Text;
    details : Text;
  };
  type Comment = {
    userName : Text;
    comment : Text;
    timestamp : Time.Time;
  };
  type NewActor = {
    commentsCount : Nat;
    comments : List.List<Comment>;
    orderResults : Map.Map<Text, Order>;
  };

  public func run(_old : OldActor) : NewActor {
    {
      commentsCount = 100;
      comments = List.empty<Comment>();
      orderResults = Map.empty<Text, Order>();
    };
  };
};
