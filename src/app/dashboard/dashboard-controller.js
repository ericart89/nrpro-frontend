/**
 * Created by ericart on 28/02/2017.
 */
(function () {
    'use strict';
    angular.module('dashboard').controller('dashboardController', dashboardController);
    dashboardController.$inject = ["$scope",'resp'];

    function dashboardController($scope,resp) {
        $scope.isLoading=false;

        if ( window.history.replaceState ) {
            window.history.replaceState( null, null, window.location.href );
        }

        $scope.allResults=resp.data.results;//resp.data.results;

        $scope.mapResults = new Map();
        $scope.allResults.forEach(function (d) {
            d.candidate.formula=d.candidate.formula.replace(/(\d+)/g,"<sub>"+"$1"+"</sub>");
            if($scope.mapResults.has(d.file)){
              $scope.mapResults.get(d.file).push(d)
            }else{
              var newArray=[d];
              $scope.mapResults.set(d.file,newArray)
            }
        });

        for (const array of $scope.mapResults.values()) {
            array.sort((a,b) => (a.score > b.score) ? -1 : ((b.score > a.score) ? 1 : 0));}

        $scope.files=Array.from($scope.mapResults.keys());

        if ($(window).width() < 768) {
            $scope.toggled=true;
        }else{
            $scope.toggled=false;}

        // Toggle the side navigation
        $scope.changeImg= function() {
            $scope.toggled = !$scope.toggled;
            $("body").toggleClass("sidebar-toggled");
            $(".sidebar").toggleClass("toggled");
            if ($(".sidebar").hasClass("toggled")) {
                $('.sidebar .collapse').collapse('hide');}
        };

        // Close any open menu accordions when window is resized below 768px
        $(window).resize(function() {
            if ($(window).width() < 768) {
                $('.sidebar .collapse').collapse('hide');
                $scope.$apply(function() {$scope.toggled=true;});
            }else{
                $scope.$apply(function() {$scope.toggled=false;});
            }
        });

        $scope.$watch('toggled', function() {
            if($scope.toggled){
                $scope.logo="images\\shortLogo.png";
            }else{
                $scope.logo="images\\logo.png";
            }
        });
        $scope.isNewView=false;



    }
})();
