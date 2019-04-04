/**
 * Created by ericart on 28/02/2017.
 */
(function () {
    'use strict';

    angular.module('dashboard').controller('formController', formController);
    formController.$inject = ["$scope",'$location','MultiPartForm'];
    function formController($scope,$location,MultiPartForm) {
        $scope.spectra={charge:1,tolerance:2,file:"g"};
    var formController = this;

    formController.norineID="";
    formController.pepCharge=1;
    formController.msmsTolerance=0.01;
    formController.norineID="";
    formController.myFile="";

    formController.neutralLosses = {
        h2o: false,
        nh3: false,
        co: false,
        c2h4: false
    };

    $scope.sendFile = function(valid){
        //f (valid){
            //FormService.setFormData(formController.norineID,formController.pepCharge,formController.msmsTolerance,formController.neutralLosses,formController.myFile);

        MultiPartForm.setFormData($scope.spectra);


        $location.path('/results');
       // }else{
            //console.log("Invalid form");
       // }

    }
    }
})();