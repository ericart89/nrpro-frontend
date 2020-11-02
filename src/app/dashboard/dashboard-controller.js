/**
 * Created by ericart on 28/02/2017.
 */
(function () {
    'use strict';
    angular.module('dashboard')
        .controller('dashboardController', dashboardController)
        .filter('ext',ext);
    dashboardController.$inject = ["$scope",'resp'];

    function ext(){
        return function (text) {
            return text.split('.')[0];
        };
    }

    function dashboardController($scope,resp) {

        $scope.isLoading=false;

        if ( window.history.replaceState ) {
            window.history.replaceState( null, null, window.location.href );
        }

        $scope.allResults=resp.data.results;//resp.data.results;

        var hasPVal=resp.data.hasPVal;
        $scope.inputSettings={
            parentTolerance:resp.data.parentTolerance,
            parentMassUnit:resp.data.parentMassUnit,
            tolerance:resp.data.tolerance,
            msmsMassUnit:resp.data.msmsMassUnit,
            deisotoping:resp.data.deisotoping,
            useDecoy:resp.data.useDecoy,
            hasZCions:resp.data.hasZCions,
            protonAdduct:resp.data.protonAdduct,
            neutrallosses:resp.data.neutrallosses,
            adducts:resp.data.adducts,
        };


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
            if(hasPVal){
                array.sort((a,b) => (a.pVal < b.pVal) ? -1 : ((b.pVal < a.pVal) ? 1 : 0));
            }else{
                array.sort((a,b) => (a.scoredPeaks > b.scoredPeaks) ? -1 : ((b.scoredPeaks > a.scoredPeaks) ? 1 : 0));
            }
        }

        $scope.files=Array.from($scope.mapResults.keys());
        var keepItToggled= false;
        if ($(window).width() < 768) {
            $scope.toggled=true;
        }else{
            if(!keepItToggled){
                $scope.toggled=false;
            }

        }

        // Toggle the side navigation
        $scope.changeImg= function() {
            $scope.toggled = !$scope.toggled;
            if($scope.toggled){
                keepItToggled=true;
            }else{
                keepItToggled=false;
            }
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
                if(!keepItToggled){
                    $scope.$apply(function() {$scope.toggled=false;});
                }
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
