/**
 * Created by ericart on 28/02/2017.
 */
(function () {
    'use strict';
    angular.module('dashboard').service('MultiPartForm', MultiPartForm);
    function MultiPartForm() {
        var service = this;
        service.createMultiPartForm=function (data) {
            var fd =new FormData();
            for(var key in data){
                if(key=="file"){
                    var i;
                    for(i = 0; i < data[key].length; i++){
                        fd.append(key, data[key][i]);
                    }
                }else if(key=="neutrallosses" || key=="adducts"){
                  //console.log(data[key]);
                    var nlArray= data[key];
                    if(nlArray.length!=0){
                        for(var n in data[key]){
                            if(data[key][n])
                                fd.append(key, n);
                        }
                    }else{
                        fd.append(key, null);
                    }
                }else if(key=="bonds" || key=="ions"){
                    for(var n in data[key]){
                        if(data[key][n])
                            fd.append(key, n);
                    }
                } else{
                    fd.append(key, data[key]);
                }
            }
            return fd;
        };
    }
})();
