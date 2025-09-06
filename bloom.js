var app = angular.module("blossomCartApp", ["ngRoute"]);

app.config(function($routeProvider) {
  $routeProvider
    .when("/bloomcart_home", {
      templateUrl: "bloomcart_home.html"
    })
    .when("/bloomcart_flowers", {
      templateUrl: "bloomcart_flowers.html",
      controller: "FlowerController"
    })
    .when("/cart", {
      templateUrl: "cart.html",
      controller: "CartController"
    })
    .when("/confirm", {
      templateUrl: "confirm.html"
    })
    .otherwise({
      redirectTo: "/bloomcart_home"
    });
});

app.run(function($rootScope) {
  $rootScope.cart = JSON.parse(localStorage.getItem("cart")) || [];
});

app.controller("FlowerController", function($scope, $rootScope) {
  $scope.flowers = [
    { id: 1, name: "Red Roses", price: 150, image: "https://i.pinimg.com/736x/7e/6d/de/7e6dde95909dd8d281db15e57da78be9.jpg" },
    { id: 2, name: "Sunflowers", price: 100, image: "https://i.pinimg.com/736x/ba/4c/53/ba4c539fbe786780dcd3bd7833600fb7.jpg" },
    { id: 3, name: "White Lilies", price: 120, image: "https://i.pinimg.com/736x/4f/36/91/4f36918501a1a5abeb40a79cc19aaa1a.jpg" },
    { id: 4, name: "Orchids", price: 180, image: "https://i.pinimg.com/736x/55/4d/69/554d692c76f5c95c74a26562aa8e0bbe.jpg" },
    { id: 5, name: "Marigold", price: 100, image: "https://i.pinimg.com/736x/f1/ac/5e/f1ac5e87d84793de45c180c83cb629c8.jpg" },
    { id: 6, name: "Tulip", price: 200, image: "https://i.pinimg.com/736x/d7/2b/8d/d72b8d6eef77baf4f7143d6b1efabcdc.jpg" }
  ];

  $scope.addToCart = function(flower) {
    $rootScope.cart.push(flower);
    localStorage.setItem("cart", JSON.stringify($rootScope.cart));
    alert(flower.name + " added to cart!");
  };
});

app.controller("CartController", function($scope, $rootScope) {
  $scope.cart = $rootScope.cart;

  $scope.removeItem = function(index) {
    $scope.cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify($scope.cart));
  };

  $scope.getTotal = function() {
    return $scope.cart.reduce((total, item) => total + item.price, 0);
  };

  $scope.confirmOrder = function() {
    localStorage.removeItem("cart");
    $rootScope.cart = [];
    window.location.href = "#/confirm";
  };
});
