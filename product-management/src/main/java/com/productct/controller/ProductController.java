package com.productct.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.productct.entity.Product;
import com.productct.service.ProductService;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins="http://localhost:5173")
public class ProductController {
	
	 @Autowired
	    private ProductService service;
	
	@GetMapping
	public List<Product> getAllProduct(){
		return service.getAllProducts();
	}
	
	@PostMapping
	public Product addProduct(@RequestBody Product product) {
		return service.addProduct(product);
	}
	
	@GetMapping("/{id}")
	public Product getProductById(@PathVariable int id) {
	    return service.getProductById(id);
	}
	
	@PutMapping
	public Product updateProduct(@RequestBody Product product) {
	    return service.updateProduct(product);
	}
	
	
	@DeleteMapping("/{id}")
	public String deleteProduct(@PathVariable int id) {
	    return service.deleteProduct(id);
	}

}
